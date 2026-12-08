import test from 'node:test';
import assert from 'node:assert/strict';
import {actOnPet,newPet,petAmbientPose,petIsMoving,petLimit,stepPet,type PetState} from '../features/mascot/mascotBrain';

test('a few gentle greetings are welcome; repeated petting earns a fixed quiet break that extra taps cannot prolong',()=>{
  let cat=newPet(900,0);
  for(const time of [0,500,1000]){cat=actOnPet(cat,'greet',900,time);assert.equal(cat.emotion,'happy');assert.equal(cat.mode,'greet');}
  cat=actOnPet(cat,'greet',900,1500);assert.equal(cat.mode,'avoid');assert.equal(cat.emotion,'annoyed');assert(petIsMoving(cat));
  assert(Math.abs(cat.target-cat.x)>=180);
  const deadline=cat.until,target=cat.target;
  for(const time of [1600,2000,3000,4500]){cat=actOnPet(cat,'greet',900,time);assert.equal(cat.until,deadline);assert.equal(cat.target,target);assert.equal(cat.mode,'avoid');}
  cat=stepPet(cat,900,deadline+1,80,null,.5,2,{lesson:true});assert.equal(cat.mode,'study');assert.equal(cat.emotion,'happy');
  cat=actOnPet(cat,'greet',900,12000);assert.equal(cat.mode,'greet');assert.equal(cat.petting,1,'a quiet interval clears the recent-petting streak');
});

test('cursor proximity requires a dwell, then the cat retreats with hysteresis rather than flickering at every move',()=>{
  let cat:PetState={...newPet(900,0),mode:'study',until:50000};
  cat=stepPet(cat,900,100,100,60,.5,0,{near:true,lesson:true});assert.equal(cat.emotion,'alert');assert.equal(cat.mode,'study');
  cat=stepPet(cat,900,200,100,60,.5,0,{near:false,lesson:true});assert.equal(cat.nearMs,0);assert.equal(cat.emotion,'grumpy');
  for(let time=300;time<=1100;time+=100)cat=stepPet(cat,900,time,100,60,.5,0,{near:true,lesson:true});
  assert.equal(cat.mode,'avoid');assert.equal(cat.emotion,'annoyed');const deadline=cat.until,target=cat.target;
  for(let time=1200;time<=1800;time+=100){cat=stepPet(cat,900,time,100,40+time%3,.5,0,{near:true,lesson:true});assert.equal(cat.until,deadline);assert.equal(cat.target,target);}
});

test('sleep is visibly a stationary lying pose and a close cursor wakes the cat before it walks away',()=>{
  let cat=stepPet(newPet(900,0),900,10000,100,null,.04,2);assert.equal(cat.mode,'sleep');assert.equal(cat.emotion,'sleepy');assert.equal(petAmbientPose(cat),'sleep');
  const x=cat.x,deadline=cat.until;
  cat=stepPet(cat,900,11000,100,null,.5,2);assert.equal(cat.x,x);assert.equal(cat.until,deadline);assert(!petIsMoving(cat));
  cat=stepPet(cat,900,11100,100,cat.x+44,.5,2,{near:true});assert.equal(cat.mode,'watch');assert.equal(cat.emotion,'startled');assert.equal(petAmbientPose(cat),'idle');
  cat=stepPet(cat,900,11200,100,cat.x+44,.5,2,{near:true});assert.equal(cat.emotion,'startled','startle survives long enough to be visible');
});

test('both butterflies and birds can be stalked, chased and playfully pounced at, then disappear without a persistent hunt',()=>{
  for(const [random,kind]of [[.95,'butterfly'],[.99,'bird']] as const){
    let cat=stepPet(newPet(900,0),900,10000,100,null,random);
    assert.equal(cat.prey?.kind,kind);assert.equal(cat.mode,'stalk');assert.equal(petAmbientPose(cat),'crouch');
    const modes=new Set<PetState['mode']>([cat.mode]);
    for(let time=10100;time<17000;time+=50){
      cat=stepPet(cat,900,time,50,null,.5);modes.add(cat.mode);
      if(cat.prey){assert(cat.prey.x>=0&&cat.prey.x<=900);assert(cat.prey.height>=12&&cat.prey.height<=120);}
    }
    assert(modes.has('chase')&&modes.has('pounce'));assert.equal(cat.prey,null);assert(!['stalk','chase','pounce'].includes(cat.mode));
  }
});

test('lesson desk is the default and short naps or hunts always return to study at their deadline',()=>{
  const desk:PetState={...newPet(900,0),mode:'study',until:100};
  const quiet=stepPet(desk,900,100,80,null,.5,1,{lesson:true});assert.equal(quiet.mode,'study');assert(quiet.until>=32100);
  for(const random of [.02,.99]){
    let cat=stepPet(desk,900,100,80,null,random,1,{lesson:true});assert(['sleep','stalk'].includes(cat.mode));
    for(let time=200;time<=17000;time+=100)cat=stepPet(cat,900,time,100,null,.5,1,{lesson:true});
    assert.equal(cat.mode,'study');assert.equal(cat.prey,null);assert(!petIsMoving(cat));
  }
});

test('autonomous cursor chases are occasional and stop beside the pointer with a cooldown',()=>{
  let cat:PetState={...newPet(900,0),until:15000};
  cat=stepPet(cat,900,15000,100,500,.7);assert.equal(cat.mode,'chase');const next=cat.nextChaseAt;
  for(let time=15100;time<19100;time+=50)cat=stepPet(cat,900,time,50,500,.5);
  assert(Math.abs(cat.x+44-500)>=90);
  cat=stepPet(cat,900,cat.until+1,50,500,.7);assert.equal(cat.mode,'roam');assert.equal(cat.nextChaseAt,next);
  cat=stepPet({...cat,until:next},900,next,50,500,.7);assert.equal(cat.mode,'chase');
});

test('viewport changes, invalid input and large clocks cannot teleport a cat or leave prey outside the visible stage',()=>{
  const hunting=stepPet(newPet(900,0),900,10000,100,null,.99);
  for(const width of [0,40,88,160,351,900,NaN,Infinity]){
    let cat=stepPet(hunting,width,10100,100000,Infinity,NaN);
    for(let i=0;i<50;i++){
      cat=stepPet(cat,width,10200+i*100,100,i%2?1e8:-1e8,.99);
      assert(Number.isFinite(cat.x)&&Number.isFinite(cat.target)&&Number.isFinite(cat.energy));
      assert(cat.x>=0&&cat.x<=petLimit(width));assert(cat.target>=0&&cat.target<=petLimit(width));
      if(cat.prey)assert(cat.prey.x>=0&&cat.prey.x<=width);
    }
  }
  const cat=stepPet(newPet(900,0),900,100000,100000,null,.5);assert(cat.x-24<=3.5);
});

// Idle runtime deliberately wakes only at the decision deadline, not every frame.
test('a low-energy nap ends after its deadline even with sparse idle decisions',()=>{
  let cat:PetState={...newPet(900,0),energy:0,until:100};
  cat=stepPet(cat,900,100,100,null,.5);assert.equal(cat.mode,'sleep');
  cat=stepPet(cat,900,cat.until,100,null,.5);assert.equal(cat.mode,'rest');
  assert.equal(petAmbientPose(cat),'idle');assert.equal(cat.prey,null);
});

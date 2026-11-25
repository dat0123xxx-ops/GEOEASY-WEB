# Rà soát runtime animation GEOEASY

25/11/2026, Asia/Bangkok. Đọc mã hiện hành v69 tại `/workspace/sites/geoeasy`, không sửa src/Git. Phạm vi:9mục thư viện3D; user mới yêu cầu tự chuyển động khi vào, play/pause, tăng chân thật và chỉnh UI. Đây là audit CPU/code, không là nghiệm thu browser/GPU/thiết bị.

| Mô hình | Hiện trạng autoplay | Loop/lifecycle hiện có | Việc tối thiểu |
| --- | --- | --- | --- |
| Địa cầu GLB | EarthViewer init `!reducedMotion` | EarthRuntime scheduler theo invalidate; hidden/outside tắt frame; delta clamp0.1s; kéo tạm ngừng rồi tiếp khi nhả; keyboard gọi parentpause; calibrating chặn xoay | Giữ scheduler/geometry/calibration; chuẩn hoá chữ và nútplay/pause, phímSpace khi canvasfocus; không làm mờ nghĩa hiệu chuẩnunverified. |
| Trái Đất–Mặt Trời | SolarLearningPage init `!reducedMotion` | RAF20Hz cập nhật config; hidden dừng hẳn; ngoài viewport ngừng frame và tiếp khi trở lại; reduce dừng; scientific control dừng. SolarScene renderer stableeffect[] và objects.update | Tái dùng logic/chỉ chuẩn hoá thanhplay; nếu pause khidrag thì thêm onPause choSolarScene, hiện camera drag không gọiparentpause. Giữ tốc độ15°orbit/4solarHours quyước khácngày–nămthực. |
| Cấu tạo | EarthSystemsPanel autoRotate=false | EarthScene OrbitControls draw-on-change; visibility guards; startdrag/key dừng autoRotate | Autoplay xoay camera nhẹ, play/pauseđọcđược; không tự đổi lớp/độdàyhọc. |
| Các quyển | Như cấu tạo | Build state tương tác từnglựa chọn; không phase riêng | Chuyển động quan sát/camera nhẹ, có thể decorative interaction riêng đãnhãn; không tự đổi câu trảlời hoặcselecteddata. |
| Mảng kiến tạo | Globeview autoRotatefalse, contact TectonicPlayback playingfalse | Contact setInterval150ms progress+.015; dừngở1; hidden dừng; chưa pause ngoài viewport. EarthScene rebuild toànrootmỗi progress | Autoplay process cho contact hoặc xoay globe; thêm visibility/reduced/manual guards. Render ổnđịnh hoặc ít nhất không tái tạo WebGL context. |
| Khí áp & gió mùa | WeatherPlayback playingfalse | interval150ms; formation/belts stopatend, circulation/monsoonloop; hidden dừng; IntersectionObserver dừng ngoài view; reduce dừng | Autoplay khoa học theo view. `EarthScene` đã advancecache cho3view≠formation; formation vẫn rebuildroot. Observer hiện khởitạo không kiểmtypeof. |
| Địa hình | TerrainScene static | Renderer chỉrender khiđổi; effectdeps data/contours/routes/createObjects/canvasLabel | Cameraorbit nhẹ cóplay/pause; không animate height/contour/route metrics đểtránhdữkiệntựđổi. |
| Lưu vực | WaterScene static | factorydeps basin,raining; `TerrainScene` effectdependencyfactory làmrenderer/camerarebuild mỗi lần đổi nhóm/cómưa. Steptablekhácđồhìnhdịchchuyển | Đường giọt/dòng có thể animate ownedparticles, không gọi là thời gian truyền/flowdischarge. Rain0 vàưaendkhôngvẽmưamới. Giữcân bằng học, fluxnotactualrouting. |
| Gió vượt núi | OrographicScene static | factorydeps config,step → mỗi bước/đổiconfig tạo/dọn toànrenderer/camera/geometry | Táchterrainconstruction theoheight và ownedupdate theo step/config. Khối khí move trên cùngsurface+100m; cloud/rainconditions dùng dữ liệu hiệncó; lee null vẫnunknown. |

## Bottleneck và lộ trình nhỏ

1. **Không tái tạo renderer theo bước.** `TerrainScene.tsx` khởi tạo WebGLRenderer trongeffect deps`createObjects`, trongkhiOrographicScene factory useMemo[config,step]. Khiautoadvance20–30Hz sẽ tạo hàngloạtWebGLcontexts/meshes/camerareset. Tạofactory ổnđịnh theo topology (height/basin nếucần); trả`update`/`animate`cùnggroup/dispose hoặc truyền callback nhậnownedobjects. Dùngrefscho latestconfig/step. SolarScene objects.update là mẫuđãcó.
2. **Rebuild EarthScene contact/formation.** EffectEarthScene giữkeycache khi`module=atmosphere && view!==formation`; bỏprogress, belts bỏseason. `BuiltScene.advance(state)` đã có circulation/belts/monsoon và thaytransform/particles. Formation/tectonic tínhgeometry từprogress vàkhôngadvance. Cóthể mở rộngfactoryreturnadvance hợpđồngnày; hoặc giữ7Hzstatexửlí rõgiớihạnCPU thayvìđẩy60Hzrebuild. Không giảđịnhrenders60FPS khiobjectsthực7Hz.
3. **SessionStorage trên mỗi tick.** `useEarthSession.ts` saveEarthSession sau mọi statechange;150msprogress→~6,7writes/s. Đưa animationphase vào ref/modelruntime hoặc debounce/checkpoint (pause/scenario/pagehide/unmount) giữ keys/schema cũ; đừng mấtlastselectedstate hoặc tạoduoclatewrite saucleanup. Bọcstorageerrors như helpercũ.
4. **Autoroate phụthuộc frame rate.** EarthScene gọi`controls.update()` khôngdelta, autoRotateSpeed`.65`; thay bằngdelta seconds trongdraw vàresetlast khiẩn/ngoàiview/paused đểresume khôngcatchup. Globe đã códelta0.048rad/s vàclamp. Terrain camera cần tựrotate theo dt, không thêmRAF khi paused/static.
5. **Một controller nhỏ, không hai clock chồng.** Nếu thêmsharedhook, nhận enabled/visible/reduced, callbackdt/elapsed; defaultplay`!reducedMotion`, requestngười dùngtrênplay; hidden/outside cancelframe/resetlast; cleanupcancel/idempotent; clampdt tránhjump. Dùngrefscho callback đểkhôngrestartRAF theoReactstateeverytick. View2D cóthể giữtừngbước, không đòi GPU.
6. **Manual interaction.** Cho phímSpace chỉkhi canvas hoặcplaycontrolcófocus; khôngbắtSpace ởtextarea/input/select hoặc Ctrl/Alt/Meta. Kéo/camera/sliders shouldpause phùhợp; `OrbitControls.start` hook đãcó ởEarthScene/Globe, thiếuSolar/Terrain. Nútphím reset/step giữcùngstate, pause giữvịtrí, resume khôngreset. Respectreduced-motion khôngtựbật khiuser tắtsetting.

## Test impact cụ thể

- `src/utils/terrainSceneControls.test.ts`: CPUrendererfixture mongrenderer không tăng khiexaggeration; mởrộng đểstep/motionupdates không tăngconstructor; pause/hidden/unmount cancelframe; update khôngsửadữliệugeometry; disposal mộtlần.
- `src/utils/orographicModel.test.ts` & `expansionPagesInteraction.test.ts`: hiện kiểmheight+100m, dry/lowmountain/cloud-only/lee-null, frozenA/B. Giữhết; autoplay đừng capture movingtime làm falsify heldvariables. UItests currently assume defaultstatic and manualstep; cầnexplicitpause/fakeRAF trướcassert.
- `src/utils/waterModel.test.ts`/`waterPageInteraction.test.ts`: giữmassbalance/totalsandcapture. Particle count/phase chưa làm³ hoặcm³/s; rain0khôngtạo precipitation; paused/camera khôngđổicalculations/councilnotes.
- `src/utils/solarPageInteraction.test.ts`, `solarSceneControls.test.ts`: đãcófakeRAF/visibility/zoom; preservepause/resume/scaleandcoords, bổsungSpace/drag nếuđổi.
- `src/features/earth3d/EarthRuntime.lifecycle.test.ts`: đãkiểmframes stophidden/outside/reduced/resources. Khôngđổimodelsource/cacheownership, testthêmSpace/explicitpause nếuUIhookmới.
- `src/utils/earthSceneInteractions.test.ts`/`earthLearningSession.test.ts`: keepOrbitControls momentum/selection andstoragecompat; tăngautoplaykhôngcho tọađộGLB đượcđánhverified.

## Chân thật, asset và giới hạn

- Bề mặt Terrain hiệnLambert vertexcolor (dữliệucaođộ) vàDirectional/Ambient; thêmStandard roughness/normaldetail là thaylighting, không nângheight/đổimesh. Normalbake phảiown/cache/dispose texture rõ; khôngdispose sharedcache perinstance. Giữ đườngđồngmức/legend/datareadout.
- Các mô-đun EarthScene đãStandardmaterials +ACES. Đừng tăngdrawcalls bằngcloudspheres từngframe hoặcshadowheavy. Existing softwareSVGfallbackkhôngcóPBR, cầngracefulfallbackthểhiệnđượclabels/data.
- GLB cũ/cachematerialownership giữ; không thayraw geometry/UV/calibration để“chânthật”. Shader/texture new ownedmeshphảicófallback lỗi/tải muộn sauunmount.
- Wateranimation làkýhiệu flowdirection; surfaceboxkhôngroutetimetravel hoặcforecast. Orographic thời giantrìnhdiễn khônglàwindvelocity; lee mây/mưa`null`, khôngrainiconkhôngđồngnghĩakhô. Solar speedratiođãgiảđịnh; tectonic14s khôngthểgánnămdịachấtthực.
- SkillBlender ZIP cóanimation/asset-optimization liênquan nhưngkhôngthaynguồnSGK/primaryscience. Browser tools: current ALL_TOOLS khôngcóbrowser/desktop/computer/blender-control name; localcua_repl.js tìmở/workspace/.codex,/workspace/.agents,/tmp,/opt khôngthấy. Khônglaunchserver,khônginstallbrowser; GPU/touch/layout375px/manualacceptance cònchờ.

CREATE TABLE pupils (
  id TEXT PRIMARY KEY, username TEXT NOT NULL UNIQUE, name TEXT NOT NULL, pass TEXT, disabled INTEGER NOT NULL DEFAULT 0,
  reset TEXT, expires INTEGER, created INTEGER NOT NULL, demo INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE TABLE auth_sessions (token TEXT PRIMARY KEY, pupil TEXT NOT NULL REFERENCES pupils(id), expires INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE auth_limits (scope TEXT PRIMARY KEY, bucket INTEGER NOT NULL, count INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE classrooms (
  id TEXT PRIMARY KEY, title TEXT NOT NULL, grade INTEGER NOT NULL, year INTEGER NOT NULL, code TEXT NOT NULL UNIQUE,
  archived INTEGER NOT NULL DEFAULT 0, UNIQUE(title,year)
);
--> statement-breakpoint
CREATE TABLE roster (
  pupil TEXT NOT NULL REFERENCES pupils(id), room TEXT NOT NULL REFERENCES classrooms(id),
  year INTEGER NOT NULL, status TEXT NOT NULL, updated INTEGER NOT NULL, PRIMARY KEY(pupil,room)
);
--> statement-breakpoint
CREATE UNIQUE INDEX single_active ON roster(pupil,year) WHERE status='active';
--> statement-breakpoint
CREATE UNIQUE INDEX single_pending ON roster(pupil,year) WHERE status='pending';
--> statement-breakpoint
CREATE TABLE journal (
  id TEXT PRIMARY KEY, room TEXT NOT NULL REFERENCES classrooms(id), day TEXT NOT NULL, periods INTEGER NOT NULL,
  lesson TEXT NOT NULL, section TEXT NOT NULL, plan TEXT NOT NULL, actual TEXT NOT NULL, note TEXT NOT NULL, reason TEXT NOT NULL, updated INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE media (id TEXT PRIMARY KEY, owner TEXT NOT NULL, name TEXT NOT NULL, mime TEXT NOT NULL, size INTEGER NOT NULL, created INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE tasks (
  id TEXT PRIMARY KEY, title TEXT NOT NULL, kind TEXT NOT NULL, instructions TEXT NOT NULL, year INTEGER NOT NULL,
  rooms TEXT NOT NULL, created INTEGER NOT NULL, due INTEGER NOT NULL, settings TEXT NOT NULL, questions TEXT NOT NULL,
  material TEXT REFERENCES media(id), link TEXT, closed INTEGER
);
--> statement-breakpoint
CREATE TABLE targets (task TEXT NOT NULL REFERENCES tasks(id), pupil TEXT NOT NULL REFERENCES pupils(id), room TEXT NOT NULL REFERENCES classrooms(id),
  opened INTEGER, extra INTEGER NOT NULL DEFAULT 0, PRIMARY KEY(task,pupil));
--> statement-breakpoint
CREATE INDEX targets_pupil ON targets(pupil,task);
--> statement-breakpoint
CREATE TABLE attempts (
  id TEXT PRIMARY KEY, task TEXT NOT NULL, pupil TEXT NOT NULL, seq INTEGER NOT NULL,
  start INTEGER NOT NULL, deadline INTEGER, saved INTEGER NOT NULL, answers TEXT NOT NULL, upload TEXT REFERENCES media(id),
  revision INTEGER NOT NULL DEFAULT 0, submitted INTEGER, score REAL, marks TEXT, manual INTEGER NOT NULL DEFAULT 0, comment TEXT NOT NULL DEFAULT '',
  UNIQUE(task,pupil,seq), FOREIGN KEY (task,pupil) REFERENCES targets(task,pupil)
);
--> statement-breakpoint
CREATE UNIQUE INDEX one_draft ON attempts(task,pupil) WHERE submitted IS NULL;
--> statement-breakpoint
CREATE TABLE study (pupil TEXT NOT NULL REFERENCES pupils(id), slot TEXT NOT NULL, data TEXT NOT NULL, updated INTEGER NOT NULL, PRIMARY KEY(pupil,slot));
--> statement-breakpoint
CREATE TABLE devices (endpoint TEXT PRIMARY KEY, pupil TEXT NOT NULL REFERENCES pupils(id), subscription TEXT NOT NULL, origin TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE notices (id TEXT PRIMARY KEY, pupil TEXT NOT NULL REFERENCES pupils(id), task TEXT NOT NULL, event TEXT NOT NULL, message TEXT NOT NULL, created INTEGER NOT NULL, seen INTEGER, UNIQUE(pupil,task,event));
--> statement-breakpoint
CREATE INDEX notices_pupil ON notices(pupil,created);
--> statement-breakpoint
CREATE TABLE grade_log (id TEXT PRIMARY KEY, attempt TEXT NOT NULL REFERENCES attempts(id), previous REAL, revised REAL NOT NULL, marks TEXT, note TEXT NOT NULL, updated INTEGER NOT NULL);

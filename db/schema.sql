PRAGMA foreign_keys=ON;
PRAGMA journal_mode=WAL;
PRAGMA busy_timeout=5000;
PRAGMA trusted_schema=OFF;
CREATE TABLE IF NOT EXISTS catalog(
 id TEXT PRIMARY KEY, position INTEGER UNIQUE NOT NULL,
 body TEXT NOT NULL CHECK(json_valid(body))
) STRICT;
CREATE TABLE IF NOT EXISTS accounts(
 id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, password TEXT NOT NULL,
 handle TEXT UNIQUE NOT NULL, state TEXT NOT NULL CHECK(json_valid(state))
) STRICT;
CREATE TABLE IF NOT EXISTS sessions(
 hash TEXT PRIMARY KEY, uid TEXT NOT NULL REFERENCES accounts ON DELETE CASCADE, expires INTEGER NOT NULL
) STRICT;
CREATE INDEX IF NOT EXISTS sessions_user ON sessions(uid);
CREATE TABLE IF NOT EXISTS friendships(
 sender TEXT REFERENCES accounts ON DELETE CASCADE NOT NULL,
 recipient TEXT REFERENCES accounts ON DELETE CASCADE NOT NULL,
 accepted INTEGER NOT NULL DEFAULT 0 CHECK (accepted IN (0,1)),
 CHECK (sender<>recipient), PRIMARY KEY(sender,recipient)
) STRICT;
CREATE UNIQUE INDEX IF NOT EXISTS pair ON friendships(min(sender,recipient),max(sender,recipient));
CREATE TABLE IF NOT EXISTS recommendations(
 id TEXT PRIMARY KEY, sender TEXT NOT NULL REFERENCES accounts ON DELETE CASCADE,
 recipient TEXT NOT NULL REFERENCES accounts ON DELETE CASCADE, media TEXT NOT NULL,
 note TEXT NOT NULL, created INTEGER NOT NULL, UNIQUE(sender,recipient,media), CHECK(sender<>recipient)
) STRICT;
CREATE TABLE IF NOT EXISTS comments(
 id TEXT PRIMARY KEY, owner TEXT NOT NULL REFERENCES accounts ON DELETE CASCADE,
 media TEXT NOT NULL, author TEXT NOT NULL REFERENCES accounts ON DELETE CASCADE,
 body TEXT NOT NULL, created INTEGER NOT NULL
) STRICT;
CREATE INDEX IF NOT EXISTS threads ON comments(owner,media);
CREATE TABLE IF NOT EXISTS likes(
 owner TEXT NOT NULL REFERENCES accounts ON DELETE CASCADE, media TEXT NOT NULL,
 comment TEXT NOT NULL, author TEXT NOT NULL REFERENCES accounts ON DELETE CASCADE,
 PRIMARY KEY(owner,media,comment,author)
) STRICT;
CREATE TRIGGER IF NOT EXISTS erase_replies AFTER DELETE ON comments
 BEGIN DELETE FROM likes WHERE comment=OLD.id; END;
CREATE TRIGGER IF NOT EXISTS erase_tips AFTER DELETE ON friendships
 BEGIN DELETE FROM recommendations WHERE (sender=OLD.sender AND recipient=OLD.recipient) OR (sender=OLD.recipient AND recipient=OLD.sender); END;
PRAGMA user_version=1;

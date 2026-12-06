package migrations

import (
	"github.com/pocketbase/pocketbase/core"
	m "github.com/pocketbase/pocketbase/migrations"
)

// Both tables are derived from matches and rebuilt at startup. v2.7 images
// ignore them, so an image rollback keeps working.
func init() {
	m.Register(func(app core.App) error {
		_, err := app.DB().NewQuery(`
CREATE TABLE kokko_networks (
 kind TEXT NOT NULL, player_id TEXT NOT NULL REFERENCES kokko_profiles(id), network TEXT NOT NULL,
 PRIMARY KEY(kind,player_id)
);
CREATE INDEX kokko_network_members ON kokko_networks(kind,network);
CREATE TABLE kokko_rank_apex (
 season INTEGER NOT NULL, kind TEXT NOT NULL, played_on TEXT NOT NULL,
 player_id TEXT NOT NULL REFERENCES kokko_profiles(id), tier INTEGER NOT NULL CHECK(tier IN (8,9)),
 PRIMARY KEY(season,kind,played_on,player_id)
);
CREATE INDEX kokko_rank_apex_player ON kokko_rank_apex(player_id,season,kind);
`).Execute()
		return err
	}, func(app core.App) error {
		_, err := app.DB().NewQuery("DROP TABLE kokko_rank_apex; DROP TABLE kokko_networks;").Execute()
		return err
	})
}

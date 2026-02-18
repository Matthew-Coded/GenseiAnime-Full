from app.extensions import ma
from app.models import WatchlistItem, Anime

class AnimeSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = Anime
        load_instance = False

anime_schema = AnimeSchema()
animes_schema = AnimeSchema(many=True)

class WatchlistSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = WatchlistItem
        load_instance = False

watchlist_schema = WatchlistSchema()
watchlists_schema = WatchlistSchema(many=True)

from app.extensions import ma
from app.models import Users


class UserSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = Users
        load_instance = False

user_schema = UserSchema()


class UserSafeSchema(ma.SQLAlchemyAutoSchema):
    class Meta:
        model = Users
        load_instance = False
        exclude = ("password",)

user_safe_schema = UserSafeSchema()
users_safe_schema = UserSafeSchema(many=True)


login_schema = UserSchema(only=("email", "password"))

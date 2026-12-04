"""Print a local ASPU Insight login session (JWT pair + user) as JSON, for capture-projects.mjs.

Run from the backend folder with its venv:  .venv/Scripts/python <this file> <email>
Only touches the local db.sqlite3; nothing is written.
"""
import json
import os
import sys

sys.path.insert(0, os.getcwd())
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "aspu_insight.settings")

import django  # noqa: E402

django.setup()

from django.contrib.auth import get_user_model  # noqa: E402
from rest_framework_simplejwt.tokens import RefreshToken  # noqa: E402

from accounts.serializers import UserSerializer  # noqa: E402

user = get_user_model().objects.get(email=sys.argv[1])
refresh = RefreshToken.for_user(user)
print(json.dumps({"access": str(refresh.access_token), "refresh": str(refresh), "user": UserSerializer(user).data}, default=str))

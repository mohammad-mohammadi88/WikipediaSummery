# Project

This project is a simple info picker from wikipedia.

# 🚀 GET /topic/:topic

Send the topic you want as :topic and get the introduction about that topic.

# Cache

We used redis cache for caching info about each topic for 30 minutes to not get it each time you send request.

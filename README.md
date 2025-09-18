Jansamadhan
Overview

Jansamadhan is a crowdsourced civic issue reporting and resolution platform designed to bridge the communication gap between citizens and municipal authorities. It allows citizens to report real-time civic issues such as potholes, garbage, and malfunctioning streetlights, and enables administrators to track, assign, and resolve these issues efficiently through a centralized dashboard.

Problem Statement

Local governments often struggle to promptly identify, prioritize, and resolve everyday civic issues due to the lack of effective real-time reporting systems. Citizens encounter these issues daily but have no structured way to report them, leading to delays and unaccountability.

Solution

Jansamadhan provides a mobile-first web platform where citizens can submit issues with location and photos, and track their status. Administrators can view all complaints, assign them to workers, and update their resolution progress. This system encourages civic engagement, reduces duplicate reports, and improves municipal response times.

Key Features
Citizen Side

Register/login using email or phone number with password.

Submit complaints with:

Live camera photo capture (no gallery upload)

Automatic location detection (HTML Geolocation API)

Category selection (Pothole, Garbage, Streetlight, etc.)

Description text

Prevent duplicate complaints using geolocation proximity check ($near query in MongoDB).

Upvote nearby existing complaints instead of creating new ones.

View all complaints on an interactive map with category filters and status-based colors.

Track complaint status: Pending, Assigned, In Progress, Resolved.

Get real-time notifications when complaint status changes.

Admin Side

Login only with pre-registered worker accounts (workerID + password).

View all complaints with filters by category, location/ward, and status.

Assign complaints to workers based on expertise.

Update complaint status and set estimated resolution time.

Monitor system performance with analytics dashboard (complaints by category, average resolution time, active workers).

# Smart Placement & Career Tracking Portal

## Database Collections

### 1. Users
- name
- email
- password
- role

### 2. Students
- userId
- usn
- branch
- semester
- cgpa
- skills
- projects
- certifications
- resume
- placementStatus

### 3. Companies
- companyName
- package
- location
- eligibleCGPA
- deadline

### 4. PlacementDrives
- companyId
- date
- venue
- eligibleBranches
- eligibleSemester

### 5. Applications
- studentId
- companyId
- status

### 6. Documents
- studentId
- resume
- certificates

### 7. Notifications
- title
- message
- for
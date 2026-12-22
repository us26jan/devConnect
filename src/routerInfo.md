## authRouter

- POST /signup
- POST /login
- POST /logout

## profileRouter

- GET /profile/view
- PATCH /profile/edit
- PATCH /profile/password

## connectionRequestRouter

- POST /request/send/interested/:userID
- POST /request/send/ignored/:userID
- POST /request/review/accepted/:userID
- POST /request/review/rejected/:userID

## userRouter

- GET /user/connections
- GET /user/requests
- GET /user/feed - gets you profiles of people on platform on your feed

Status: ignore,interested,accepted, rejected

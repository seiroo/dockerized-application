# Dockerized Application

## Structure
- `back`: REST API + PostgreSQL (container)
- `front`: Next.js SPA
- `README.md`

## Steps to run with Docker
1. Create network:
```bash
docker network create app-net
```

PowerShell note: the bash line continuation (`\`) will fail in PowerShell. Use the PowerShell blocks below or run the one-line commands. If you use PowerShell backticks for line continuation, the backtick must be the last character on the line (no trailing spaces).

2. Start the database (PostgreSQL):
```bash
docker run -d --name db \
  --network app-net \
  -v db-data:/var/lib/postgresql/data \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=admin \
  -e POSTGRES_DB=appdb \
  postgres:15
```

PowerShell (one line):
```powershell
docker run -d --name db --network app-net -v db-data:/var/lib/postgresql/data -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=admin -e POSTGRES_DB=appdb postgres:15
```

3. Build images:
```bash
docker build -t app-back:latest ./back
docker build -t app-front:latest --build-arg NEXT_PUBLIC_API_BASE_URL=/api ./front
```

4. Start containers:
```bash
docker run -d --name back --network app-net -p 8080:8080 `
  -e SPRING_DATASOURCE_URL="jdbc:postgresql://db:5432/appdb" `
  -e SPRING_DATASOURCE_USERNAME="postgres" `
  -e SPRING_DATASOURCE_PASSWORD="admin" `
  -e APP_CORS_ALLOWED_ORIGINS="http://localhost:3000" `
  app-back:latest

docker run -d --name front --network app-net -p 3000:80 app-front:latest
```

PowerShell (one line):
```powershell
docker run -d --name back --network app-net -p 8080:8080 -e SPRING_DATASOURCE_URL="jdbc:postgresql://db:5432/appdb" -e SPRING_DATASOURCE_USERNAME="postgres" -e SPRING_DATASOURCE_PASSWORD="admin" -e APP_CORS_ALLOWED_ORIGINS="http://localhost:3000" app-back:latest

docker run -d --name front --network app-net -p 3000:80 app-front:latest
```

5. Open in the browser:
```
http://localhost:3000
```

6. Stop and clean up:
```bash
docker stop front back db
docker rm front back db
docker network rm app-net
```

## Database
- The `tasks` table is created automatically when the back starts (JPA `ddl-auto=update`).


### Frontend
Environment variable:
- `NEXT_PUBLIC_API_BASE_URL` (defaults to `http://localhost:8080/api`)

PowerShell:
```powershell
cd front
npm install
$env:NEXT_PUBLIC_API_BASE_URL="http://localhost:8080/api"
npm run dev
```

bash:
```bash
cd front
npm install
export NEXT_PUBLIC_API_BASE_URL="http://localhost:8080/api"
npm run dev
```

## Back endpoints
- `GET /api/tasks`
- `GET /api/tasks/{id}`
- `POST /api/tasks` body: `{ "title": "..." }`
- `PUT /api/tasks/{id}` body: `{ "title": "...", "completed": true }`
- `DELETE /api/tasks/{id}`

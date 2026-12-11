# ASP.NET Core task API
A minimal Web API on .NET 8: list, create, complete and delete tasks. Data is kept in memory.

    dotnet run --urls http://localhost:5000
    curl -X POST http://localhost:5000/tasks -H "Content-Type: application/json" -d '{"title":"Write docs"}'

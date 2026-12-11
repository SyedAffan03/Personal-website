using System.Collections.Concurrent;

var app = WebApplication.CreateBuilder(args).Build();
var tasks = new ConcurrentDictionary<int, TaskItem>();
var lastId = 0;

app.MapGet("/tasks", () => tasks.Values.OrderBy(t => t.Id));

app.MapPost("/tasks", (NewTask input) =>
{
    if (string.IsNullOrWhiteSpace(input.Title))
        return Results.BadRequest(new { error = "title is required" });
    var item = new TaskItem(Interlocked.Increment(ref lastId), input.Title.Trim(), false);
    tasks[item.Id] = item;
    return Results.Created($"/tasks/{item.Id}", item);
});

app.MapPut("/tasks/{id:int}/done", (int id) =>
{
    if (!tasks.TryGetValue(id, out var item)) return Results.NotFound();
    tasks[id] = item with { Done = true };
    return Results.Ok(tasks[id]);
});

app.MapDelete("/tasks/{id:int}", (int id) =>
    tasks.TryRemove(id, out _) ? Results.NoContent() : Results.NotFound());

app.Run();

record NewTask(string? Title);
record TaskItem(int Id, string Title, bool Done);

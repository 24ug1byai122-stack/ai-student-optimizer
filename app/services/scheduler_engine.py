from datetime import datetime, timedelta

def optimize_schedule(tasks):
    # Define Priority Weights
    priority_map = {"High": 1, "Medium": 2, "Low": 3}
    
    # Sort Tasks: High Priority -> Earliest Deadline
    sorted_tasks = sorted(
        tasks, 
        key=lambda x: (priority_map.get(x.get('priority'), 3), x.get('deadline', '9999-99-99'))
    )

    # Start scheduling from 9:00 AM or next hour
    start_time = datetime.now().replace(hour=9, minute=0, second=0, microsecond=0)
    if start_time < datetime.now():
        start_time = datetime.now() + timedelta(hours=1)

    optimized_schedule = []
    
    for task in sorted_tasks:
        # Skip completed tasks
        if task.get('completed'):
            continue

        duration = int(task.get('estimated_time', 30))
        end_time = start_time + timedelta(minutes=duration)
        
        optimized_schedule.append({
            "id": str(task.get("_id")), # Convert ObjectId to string
            "time": start_time.strftime("%I:%M %p"),
            "title": task.get('title'),
            "desc": f"Focus block for {duration} mins",
            "status": "upcoming",
            "priority": task.get('priority')
        })
        
        # Add a 10 min break
        start_time = end_time + timedelta(minutes=10)

    return optimized_schedule
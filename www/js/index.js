$(document).on("pagecreate", "#todo-page", function () {
    var tasks = [];
    var nextTaskId = 1;
    var highlightedTaskId = null;

    function createTask(text) {
        return {
            id: nextTaskId++,
            text: text,
            done: false
        };
    }

    function getTasks(done) {
        return tasks.filter(function (task) {
            return task.done === done;
        });
    }

    function renderSection(title, sectionTasks, sectionClass) {
        if (sectionTasks.length === 0) {
            return;
        }

        var $title = $("<h2>", {
            "class": "task-section-title " + sectionClass,
            text: title
        });
        var $list = $("<ul>", {
            "class": "task-list",
            "data-role": "listview",
            "data-inset": "true"
        });

        sectionTasks.forEach(function (task) {
            $("<li>", {
                "class": "task-item" + (task.id === highlightedTaskId ? " task-arrival" : ""),
                "data-task-id": task.id,
                text: task.text
            }).appendTo($list);
        });

        $("#tasks-container").append($title, $list);
        $list.listview();
    }

    function renderTasks() {
        $("#tasks-container").empty();
        renderSection("En cours", getTasks(false), "in-progress");
        renderSection("Terminees", getTasks(true), "completed");
        highlightedTaskId = null;
    }

    function findTask(taskId) {
        return tasks.filter(function (task) {
            return task.id === taskId;
        })[0];
    }

    $("#todo-form").on("submit", function (event) {
        event.preventDefault();

        var text = $("#task-input").val().trim();
        if (!text) {
            return;
        }

        tasks.push(createTask(text));
        $("#task-input").val("");
        renderTasks();
    });

    $("#reset-tasks").on("click", function () {
        if (tasks.length === 0) {
            renderTasks();
            return;
        }

        $("#tasks-container").addClass("reset-strike");

        setTimeout(function () {
            tasks = [];
            nextTaskId = 1;
            highlightedTaskId = null;
            $("#tasks-container").removeClass("reset-strike");
            renderTasks();
        }, 360);
    });

    $("#tasks-container").on("swipeleft", ".task-item", function () {
        var taskId = Number($(this).data("task-id"));
        var $item = $(this);

        $item.addClass("task-removing");

        setTimeout(function () {
            tasks = tasks.filter(function (task) {
                return task.id !== taskId;
            });
            renderTasks();
        }, 280);
    });

    $("#tasks-container").on("swiperight", ".task-item", function () {
        var taskId = Number($(this).data("task-id"));
        var task = findTask(taskId);
        var $item = $(this);

        if (task) {
            $item.addClass(task.done ? "task-returning" : "task-completing");

            setTimeout(function () {
                task.done = !task.done;
                highlightedTaskId = task.id;
                renderTasks();
            }, 280);
        }
    });
});

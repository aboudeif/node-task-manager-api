const TYPES = {
  // controllers
  UserController: Symbol.for("UserController"),
  TaskController: Symbol.for("TaskController"),

  // services
  UserService: Symbol.for("UserService"),
  TaskService: Symbol.for("TaskService"),

  // repositories
  UserRepository: Symbol.for("UserRepository"),
  TaskRepository: Symbol.for("TaskRepository"),

};

export { TYPES };
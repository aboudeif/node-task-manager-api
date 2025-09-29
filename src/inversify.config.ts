
import "reflect-metadata";
import { Container } from "inversify";

import { TYPES } from "./types/types";
import { UserRepository } from "./repositories";

const container = new Container();

container.bind<UserRepository>(TYPES.UserRepository).to(UserRepository);

export default container;

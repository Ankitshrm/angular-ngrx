import { createAction, props } from "@ngrx/store";
import { Department } from "../interfaces/department";

export const loadDepartments = createAction('[Department] Load Departments');
export const loadDepartmentsSuccess = createAction('[Department] Load Departments Success', props<{ departments: Department[] }>());
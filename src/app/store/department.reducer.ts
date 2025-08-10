import { createReducer, on } from "@ngrx/store";
import { Department } from "../interfaces/department";
import { loadDepartments, loadDepartmentsSuccess } from "./department.action";

export interface DepartmentState {
    departments: Department[];
    loading: boolean;
}

export const initialState: DepartmentState = {
    departments: [],
    loading: false,
}

export const departmentReducer = createReducer(
    initialState,
    on(loadDepartments, state => ({
        ...state,
        loading: true
    })),
    on(loadDepartmentsSuccess, state => ({
        ...state,
        departments: state.departments,
        loading: false
    })),
)
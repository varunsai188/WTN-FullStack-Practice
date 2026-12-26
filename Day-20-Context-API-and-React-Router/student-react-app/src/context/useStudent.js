import { useContext } from "react";
import StudentContext from "./StudentContext.js";

export function useStudent() {
  return useContext(StudentContext);
}
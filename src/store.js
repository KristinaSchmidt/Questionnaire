import { configureStore } from "@reduxjs/toolkit";
import questionnnaireReducer from "./features/questionnaire/questionnaireSlice"

const store = configureStore({
    reducer:{
        questionnaire: questionnnaireReducer,
    },
});

export default store;
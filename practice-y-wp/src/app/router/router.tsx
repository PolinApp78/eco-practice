
import { createBrowserRouter } from "react-router-dom";
import QList from "@/pages/q-list/ui/QList";
import QuestionDetails from "@/pages/question-detailes/ui/QuestionDetails";
import NotFound from "@/pages/not-found/ui/NotFound";
import Layout from "@/widgets/layout/ui/Layout";
import Trainer from "@/pages/trainer/ui/Trainer";
import Quiz from "@/pages/quiz/ui/Quiz";
import Statistics from "@/pages/statistics/ui/Statistics";
import Login from "@/pages/login/ui/Login";
import Registration from "@/pages/registration/ui/Registration";
import Profile from "@/pages/welcome/ui/Profile";
import { ProtectedRoute } from "./ProtectedRoute";
import ProfileLayout from "@/widgets/profile-layout/ui/ProfileLayout";
import Specializations from "@/pages/specialization/ui/Specializations";
import SpecializationDetails from "@/pages/specialization-details/ui/SpecializationDetails";
import {AdminRoute} from "@/app/router/AdminRoute";
import CreateSpecialization from "@/pages/create-specialization/ui/CreateSpecialization";
import EditSpecialization from "@/pages/edit-specialization/ui/EditSpecialization";
import ProfileEdit from "@/pages/profile-edit/ui/ProfileEdit";
import Home from "@/pages/home/ui/Home";


export const router = createBrowserRouter([

    {
        path: "/",
        element: <Layout />,
        children: [
            { path: "/", element: <Home /> },
            { path: "/questions", element: <QList /> },
            { path: "/questions/:id", element: <QuestionDetails /> },
            { path: "/trainer", element: <Trainer /> },
            { path: "/quiz", element: <Quiz /> },
            { path: "/statistics", element: <Statistics /> },
            { path: "*", element: <NotFound /> },
        ],
    },


    { path: "/login", element: <Login /> },
    { path: "/registration", element: <Registration /> },



    {
        element: <ProtectedRoute />,
        children: [
            {
                path: "profile",
                element: <ProfileLayout />,
                children: [
                    { index: true, element: <Profile /> },
                    { path: "edit", element: <ProfileEdit /> },
                    { path: "questions", element: <QList /> },
                    { path: "questions/:id", element: <QuestionDetails /> },
                    { path: "trainer", element: <Trainer /> },
                    { path: "quiz", element: <Quiz /> },
                    { path: "statistics", element: <Statistics /> },
                    { path: "specializations", children: [
                            { index: true, element: <Specializations /> },
                            { path: ":id", element: <SpecializationDetails /> },
                            {
                                element: <AdminRoute />,
                                children: [
                                    { path: "create", element: <CreateSpecialization /> },
                                    { path: ":id/edit", element: <EditSpecialization /> },
                                ],
                            },
                        ] },
                ],
            },
        ],
    },

]);

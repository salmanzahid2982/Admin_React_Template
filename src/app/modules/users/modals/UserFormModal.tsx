import React from "react";
import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import {  useQueryClient } from "@tanstack/react-query";
import { addUser, deleteUser, updateUser, getUserDetail } from "../../../api/users";
import FieldInputText from "../../../common/FieldInputText";
import { Modal, Button } from "react-bootstrap";
import { useCommonMutation, useCommonQuery } from "../../../hooks/useCommonQueryMutation";

type UserFormValues = {
    name: string;
    email: string;
    phone: string;
};

type Props = {
    isOpen: boolean;
    onClose: () => void;
    user?: any;
    mode: "add" | "edit" | "delete" | "view";
};

const UserFormModal: React.FC<Props> = ({ isOpen, onClose, user, mode }) => {
    const queryClient = useQueryClient();
    const { data: userDetails, isLoading } = useCommonQuery(
        ["userDetail", user?.id],
        () => getUserDetail(user!.id),
        {
            enabled: mode === "view" && !!user?.id,
        }
    );


    const addMutation = useCommonMutation(addUser, {
        onSuccess: (newUser) => {
            queryClient.setQueryData<any[]>(["users"], (oldUsers = []) => [...oldUsers, newUser]);
            onClose();
        },
    });

    // For update user
    const updateMutation = useCommonMutation(
        ({ id, values }: { id: number; values: any }) => updateUser(id, values),
        {
            onSuccess: (updatedUser) => {
                queryClient.setQueryData<any[]>(["users"], (oldUsers = []) =>
                    oldUsers.map((u) => (u.id === updatedUser.id ? { ...u, ...updatedUser } : u))
                );
                onClose();
            },
        }
    );

    // For delete user
    const deleteMutation = useCommonMutation(deleteUser, {
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
    });

    const initialValues: UserFormValues = {
        name: user?.name || "",
        email: user?.email || "",
        phone: user?.phone || "",
    };

    const validationSchema = Yup.object({
        name: Yup.string().required("Required"),
        email: Yup.string().email("Invalid").required("Required"),
        phone: Yup.string().required("Required"),
    });

    const handleSubmit = (values: UserFormValues) => {
        if (mode === "add") {
            addMutation.mutate(values, { onSuccess: onClose });
        } else if (mode === "edit" && user) {
            updateMutation.mutate({ id: user.id, values }, { onSuccess: onClose });
        }
    };

    const handleDelete = () => {
        if (user) {
            deleteMutation.mutate(user.id, { onSuccess: onClose });
        }
    };

    return (
        <Modal show={isOpen} onHide={onClose} centered>
            <Modal.Header closeButton>
                <Modal.Title>
                    {mode === "delete"
                        ? "Delete User"
                        : mode === "edit"
                            ? "Update User"
                            : mode === "view"
                                ? "View User"
                                : "Add User"}
                </Modal.Title>
            </Modal.Header>

            <Modal.Body>
                {mode === "delete" ? (
                    <p>
                        Are you sure you want to delete <b>{user?.name}</b>?
                    </p>
                ) : mode === "view" ? (
                    isLoading ? (
                        <p>Loading details...</p>
                    ) : (
                        <div className="p-3 border rounded bg-light">
                            <p>
                                <b>ID:</b> {userDetails?.id}
                            </p>
                            <p>
                                <b>Name:</b> {userDetails?.name}
                            </p>
                            <p>
                                <b>Email:</b> {userDetails?.email}
                            </p>
                            <p>
                                <b>Phone:</b> {userDetails?.phone}
                            </p>
                        </div>
                    )
                ) : (
                    <Formik
                        initialValues={initialValues}
                        validationSchema={validationSchema}
                        onSubmit={handleSubmit!}
                        enableReinitialize
                    >
                        {({ handleSubmit }) => (
                            <Form id="userForm" onSubmit={handleSubmit}>
                                <Field
                                    name="name"
                                    label="Full Name"
                                    component={FieldInputText}
                                    required
                                />
                                <Field
                                    name="email"
                                    type="email"
                                    label="Email"
                                    component={FieldInputText}
                                    required
                                />
                                <Field
                                    name="phone"
                                    label="Phone"
                                    component={FieldInputText}
                                    required
                                />
                            </Form>
                        )}
                    </Formik>
                )}
            </Modal.Body>

            <Modal.Footer>
                <Button variant="light" onClick={onClose}>
                    {mode === "view" ? "Close" : "Cancel"}
                </Button>

                {mode === "delete" && (
                    <Button
                        variant="danger"
                        onClick={handleDelete}
                        disabled={deleteMutation?.isPending}
                    >
                        {deleteMutation?.isPending ? "Deleting..." : "Delete"}
                    </Button>
                )}

                {(mode === "add" || mode === "edit") && (
                    <Button
                        type="submit"
                        form="userForm"
                        variant="primary"
                        disabled={addMutation?.isPending || updateMutation?.isPending}
                    >
                        {mode === "edit"
                            ? updateMutation?.isPending
                                ? "Updating..."
                                : "Update"
                            : addMutation?.isPending
                                ? "Saving..."
                                : "Save"}
                    </Button>
                )}
            </Modal.Footer>
        </Modal>
    );
};

export default UserFormModal;

// src/app/modules/users/UsersTable.tsx
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
// import { getUsers } from "../../api/users";
import { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "../../common/table";
import { DeleteConfirmModal } from "./modals/DeleteUserConfirmModal";
import { Button } from "react-bootstrap";
import { KTCardBody } from "../../../_metronic/helpers";
import SearchBar from "../../common/searchBar";
import UserFormModal from "./modals/UserFormModal";
import { CommonActions } from "../../common/Actions";
import { useCommonQuery } from "../../hooks/useCommonQueryMutation";

type User = { id: number; name: string; email: string; phone: string };

export const UsersTable = () => {

  // const { data, isLoading, error } = useCommonQuery<User[]>(
  //   ["users"],
  //   getUsers
  // );

  const [isFormOpen, setFormOpen] = useState(false);
  const [isDeleteOpen, setDeleteOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [modalMode, setModalMode] = useState<"add" | "edit" | "view">("add");

  const columns: ColumnDef<User>[] = [
    { accessorKey: "id", header: "ID" },
    { accessorKey: "name", header: "Name" },
    { accessorKey: "email", header: "Email" },
    { accessorKey: "phone", header: "Phone" },
    {
      header: "Actions",
      cell: ({ row }) => {
        const user = row.original;
        return (
          <CommonActions
            onView={() => {
              setSelectedUser(user);
              setModalMode("view");
              setFormOpen(true);
            }}
            onEdit={() => {
              setSelectedUser(user);
              setModalMode("edit");
              setFormOpen(true);
            }}
            onDelete={() => {
              setSelectedUser(user);
              setDeleteOpen(true);
            }}
            actions={["view", "edit", "delete"]}
          />
        );
      },
    },
  ];

  return (
    <KTCardBody>
      <h1>Users List</h1>

      <div className="d-flex justify-content-end align-items-center mb-3">
        <div className="w-50">
          <SearchBar placeholder="Search users..." />
        </div>
        <Button
          className="bg-green-600 text-white px-4 py-3 rounded"
          onClick={() => {
            setSelectedUser(null);
            setModalMode("add");
            setFormOpen(true);
          }}
        >
          Add User
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={data ?? []}
        loading={isLoading}
        error={error ? "Failed to fetch users" : null}
      />

      <UserFormModal
        isOpen={isFormOpen}
        onClose={() => {
          setFormOpen(false);
          setSelectedUser(null);
        }}
        user={selectedUser}
        mode={modalMode}
      />

      <DeleteConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => {
          setDeleteOpen(false);
          setSelectedUser(null);
        }}
        userId={selectedUser?.id ?? null}
      />
    </KTCardBody>
  );
};


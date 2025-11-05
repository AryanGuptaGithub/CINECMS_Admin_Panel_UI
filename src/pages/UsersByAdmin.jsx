import { useEffect, useMemo, useState } from "react";
import AdminCombobox from "../components/AdminCombobox";
import UserTile from "../components/UserTile";
import EmptyState from "../components/EmptyState";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { User } from "lucide-react";

/**
 * Main content area (center) only.
 * Props:
 *  - admins: [{ id, name }]
 *  - usersByAdmin: { [adminId]: Array<{ id, name, email }> }
 *  - defaultAdminId?: string|number
 *  - onAdminChange?: (id) => void
 */
export default function UsersByAdmin({
  admins = [],
  usersByAdmin = {},
  defaultAdminId = "",
  onAdminChange,
}) {
  const [adminId, setAdminId] = useState(defaultAdminId);
  const [searchQuery, setSearchQuery] = useState(""); // 👈 track search input

  // original users for selected admin
  const users = useMemo(
    () => (adminId ? usersByAdmin[adminId] ?? [] : []),
    [adminId, usersByAdmin]
  );

  // filtered users based on search
  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) return users;
    return users.filter(
      (u) =>
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [users, searchQuery]);

  useEffect(() => onAdminChange?.(adminId), [adminId, onAdminChange]);

  return (
    <section className="w-full">
      <div className="mb-4 lg:mb-6">
        <h2 className="text-3xl font-semibold text-white/90">Users by Admin</h2>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#121a2b] p-4 lg:p-5 shadow-lg shadow-black/10">
        {/* top controls */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Admin Selector */}
          <span className="flex flex-row gap-3 items-center">
            <p className="text-amber-50">Admins</p>
            <AdminCombobox
              admins={admins}
              value={adminId}
              onChange={(val) => {
                setAdminId(val);
                setSearchQuery(""); // reset search when admin changes
              }}
              placeholder="Select an Admin"
            />
          </span>

          {/* User count */}
          <span className="flex flex-row gap-2 items-center">
            <User color="white" />
            <span className="text-white/80 font-medium">{users.length}</span>
          </span>

          {/* Search bar — visible only when admin is selected */}
          {adminId && (
            <span className="flex flex-row gap-2 items-center">
              <Input
                placeholder="Search User..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-48 text-amber-50 placeholder:text-white/50"
              />
              <Button
                className="bg-gray-800 hover:bg-gray-700 text-white"
                onClick={() => setSearchQuery(searchQuery.trim())}
              >
                Search
              </Button>
            </span>
          )}
        </div>

        {/* main content */}
        {!adminId ? (
          <EmptyState className="mt-8" text="Please select an admin to view their users." />
        ) : filteredUsers.length === 0 ? (
          <EmptyState className="mt-8" text="No users found for the selected admin." />
        ) : (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredUsers.map((u) => (
              <UserTile key={u.id} name={u.name} email={u.email} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

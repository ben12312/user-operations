import {
    getPosts,
    getTodos,
    getUsers
} from "@/lib/api";
import {
    EnrichedUser
} from "@/lib/types";
import UserTable from "@/components/users/UserTable";
export const metadata = {
    title: "Users Workspace",
    description: "User operations dashboard",
};
export default async function UsersPage() {
        const [users, posts, todos] = await Promise.all([getUsers(), getPosts(), getTodos()]);
        const enrichedUsers: EnrichedUser[] = users.map((user) => {
            const userPosts = posts.filter((p) => p.userId === user.id);
            const userTodos = todos.filter((t) => t.userId === user.id);
            return {
                ...user,
                activity: {
                    totalPosts: userPosts.length,
                    completedTodos: userTodos.filter((t) => t.completed).length,
                    pendingTodos: userTodos.filter((t) => !t.completed).length,
                },
            };
        });
        return (
            <main className="container mx-auto px-4 py-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold">Users Workspace</h1>
                    <p className="text-gray-500 mt-2">Manage users, posts, and todo activity</p>
                </div>
                <UserTable users={enrichedUsers} />
            </main>
        );
}
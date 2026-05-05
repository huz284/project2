import Header from "@/components/Header/Header";

export default function DashboardPage() {
  return (
    <>
      <Header />
      <main className="container-main py-16">
        <div className="card-lg p-6">
          <h2 className="mb-4 text-gray-900 dark:text-white">Dashboard</h2>
          <p className="text-gray-600 dark:text-gray-400">
            Welcome to your Huzifasblogspot.
          </p>
        </div>
      </main>
    </>
  );
}

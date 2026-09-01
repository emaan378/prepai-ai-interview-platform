async function getHealthData() {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos/1", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch health data");
  }

  return response.json();
}

export default async function HealthPage() {
  const data = await getHealthData();

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <span className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            System Status
          </span>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            Health Check
          </h1>

          <div className="mt-6 rounded-xl bg-gray-50 p-5">
            <p className="text-sm text-gray-500">Fetched data</p>

            <p className="mt-2 text-lg font-semibold text-gray-900">
              {data.title}
            </p>

            <p className="mt-2 text-sm text-gray-600">
              Data was successfully fetched from the test API.
            </p>
          </div>

          <div className="mt-6 flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-green-500" />
            <span className="text-sm font-medium text-gray-700">
              Application is healthy
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
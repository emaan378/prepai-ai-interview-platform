export default function SettingsPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        
        {/* Header */}
        <section className="mb-10">
          <span className="inline-flex rounded-full bg-gray-200 px-3 py-1 text-xs font-semibold text-gray-700">
            ACCOUNT & PREFERENCES
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-gray-900">
            Settings
          </h1>
          <p className="mt-3 max-w-2xl text-lg leading-7 text-gray-600">
            Manage your personal information, adjust your practice preferences, and configure your account.
          </p>
        </section>

        <div className="space-y-8">
          
          {/* Profile Section */}
          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-gray-900">Profile Information</h2>
            <p className="mt-1 text-sm text-gray-500 mb-6">
              Update your personal details and public profile.
            </p>

            <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gray-900 text-2xl font-bold text-white">
                JD
              </div>
              <div className="flex-1 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Full Name</label>
                    <input
                      type="text"
                      defaultValue="John Doe"
                      className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none transition focus:border-gray-900 focus:ring-1 focus:ring-gray-900"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-sm font-medium text-gray-700">Email Address</label>
                    <input
                      type="email"
                      defaultValue="john@example.com"
                      className="w-full rounded-lg border border-gray-300 bg-gray-50 px-4 py-2.5 text-sm text-gray-500 outline-none"
                      disabled
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex justify-end">
              <button className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-gray-700">
                Save Profile
              </button>
            </div>
          </section>

          {/* Interview Preferences */}
          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-gray-900">Practice Preferences</h2>
            <p className="mt-1 text-sm text-gray-500 mb-6">
              Customize how the AI interview engine evaluates your answers.
            </p>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Target Role</label>
                <select className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900">
                  <option>Frontend Developer</option>
                  <option>Full Stack Developer</option>
                  <option>Backend Developer</option>
                  <option>General Software Engineer</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">Default Difficulty</label>
                <select className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-gray-900 focus:ring-1 focus:ring-gray-900">
                  <option>Adaptive (Recommended)</option>
                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Hard</option>
                </select>
              </div>
            </div>
          </section>

          {/* Notifications */}
          <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-gray-900">Notifications</h2>
            <p className="mt-1 text-sm text-gray-500 mb-6">
              Choose what updates you want to receive.
            </p>

            <div className="space-y-4">
              {[
                { title: "Weekly Progress Report", desc: "Get a summary of your practice stats every Monday." },
                { title: "Practice Reminders", desc: "Receive an email if you haven't practiced in 3 days." },
                { title: "New Feature Announcements", desc: "Updates about new interview tracks and AI features." }
              ].map((item, i) => (
                <div key={i} className="flex items-start justify-between gap-4 rounded-xl border border-gray-100 bg-gray-50 p-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                  {/* Mock Toggle Switch */}
                  <div className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full bg-gray-900 transition-colors duration-200 ease-in-out">
                    <span className="translate-x-6 inline-block h-4 w-4 mt-1 ml-1 transform rounded-full bg-white transition duration-200 ease-in-out" />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Danger Zone */}
          <section className="rounded-2xl border border-red-200 bg-red-50 p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-bold text-red-900">Danger Zone</h2>
            <p className="mt-1 text-sm text-red-700 mb-4">
              Permanently remove your account and all associated practice data.
            </p>
            <button className="rounded-lg border border-red-300 bg-white px-5 py-2.5 text-sm font-semibold text-red-700 transition hover:bg-red-50">
              Delete Account
            </button>
          </section>

        </div>
      </div>
    </main>
  );
}
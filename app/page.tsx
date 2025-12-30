import Image from "next/image";

export default function Home() {
   
  return (
    <main className="main-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
    {/* Hero Section */}
    <section className="flex  flex-col items-center justify-center  min-h-screen px4 ">
      <h1 className="text-3xl font-bold text-white mb-4">
        Aaron Kili 
      </h1>
      <p className="text-xl text-gray-400 mb-8">
        Full-Stack Developer | Building SaaS Products 
      </p>
      <div className="flex gap-4">
        <button className="px-6 py-3 bg-blue-600  text-white rounded-lg hover:bg-blue-700 transition">
          View Projects
        </button>
        <button className="px-6 py--3 border border-gray-600 text-white rounded-lg hover:bg-gray-800 transition">
          Contact Me
        </button>
      </div>
    </section>
          <section className="px-4 py-20 max-w-4xl mx-auto">
       <h2 className="text-4xl font-bold text-white mb-6"> About Me </h2>
       <p className="text-lg text-gray-300 leading relaxed">
         I'm a full-stack developer focused on building mordern SaaS applications 
         with Nexts.js, TypeScript, and PostgreSQL. Currently learning to combine web development with AI 
         and hardware engineerng to build intelligient systems that solve real-world problems.

       </p>
    </section>
    {/* Skills Section*/}
    <section className="px-4 py-20 bg-gray-900/10">
    <div className="max-w-4xl mx-auto">
       <h2 className="text-4xl font-bold text-white mb-12 text-center"> Skills </h2>

       <div className="grid  grid-cols-1 md:grid-cols-2 gap-6">
        {/* Frontend */}

        <div className="bg-gray-900 p-6 rounded-lg border border-gray-700">
          <h3 className="text-2xl font-semibold text-white mb-4"> Frontend </h3>

         <ul className="space-y-2 text-grey-300">
             <li> • Next.js & React </li>
            <li> • TypeScript </li>
            <li>• Tailwind CSS </li>
            <li>• Response Design </li>
         </ul>

        </div>
       {/* Backend */}
       <div className="bg-gray-900 p-6 rounded-lg border border-gray-700">
        <h3 className="text-2xl font-semibold text-white mb-4"> Backend </h3>
        <ul className="space-y-2 text-gray-300">
         <li>• Node.js % Python </li>
         <li> • PostgreySQL % Prisma </li>
         <li>•  API Development </li>
         <li>•  Authentication </li>
        </ul>
      </div>
       </div>
    </div>
    </section>
   <section className="px-4 py-20 max-w-6xl mx-auto">
    <h2 className="text-4xl font-bold text-white mb-12 text-center">Projects </h2>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Project 1 */}
          <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-blue-500 transition">
            <div className="h-48 bg-gradient-to-br from-blue-600 to-purple-600"></div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-white mb-2">Coming Soon</h3>
              <p className="text-gray-400 mb-4">Building awesome projects...</p>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full text-sm">Next.js</span>
                <span className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm">TypeScript</span>
              </div>
            </div>
            </div>

            {/* Projects 2 */}
            <div className="bg-gray-800 rounded-lg overflow-hidden  border border-gray-700 hover:border-blue-500 transition">
              <div className="h-48 bg-gradient-to-br from-green-600 to-teal-600"></div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2"> Coming Soon </h3>
                <p className="text-gray-400 mb-4"> Building awesome projects...</p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-green-600/20 text-green-400 rounded-full text-sm">React</span>
                  <span className="px-3 py-1 bg-teal-600/20 text-teal-400 rounded-full text-sm">Tailwind </span>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 hover:border-blue-500 transition">
              <div className="h-48 bg-gradient-to-br from-orange-600 to-red-600"></div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">Coming Soon..</h3>
                <p className="text-gray-400 mb-4">Building awesome projects...</p>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-orange-600/20 text-orange-400 rounded-full text-sm">PostgreSQL</span>
                <span className="px-3 py-1 bg-red-600/20 text-red-400 rounded-full text-sm">Prisma</span>
              </div>
              </div>
            </div>
         </div>
        </section>

   {/* Contact Section */}
     <section className="px-4 py-20 bg-gray-900/50">
     <div className="max-w-2xl mx-auto text-center">
      <h2 className="text-4x font-bold text-whote mb-6"> Let's Work Together </h2>
      <p className="text-lg text-gray-300 mb-8">
       Interested in collaborating on a project or just want to say hi?
       Feel free to reach out!
      </p>
      < a 
      href="mailto:aaron7kili@gmail.com"
      className="inline-block px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold">
        Get In Touch 
      </a>
     </div>
     </section>





    
    </main>
   )


}
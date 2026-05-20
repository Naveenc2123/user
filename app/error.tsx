'use client' 

export default function ErrorPage(){
    return(<>
    
  <div className="flex items-center justify-center flex-col h-[90vh]">
    <p className="text-base font-semibold text-red-600">404</p>
    <h1 className="mt-4 text-5xl font-semibold tracking-tight text-balance text-gray-900 sm:text-7xl">Page not found 😵</h1>
    <p className="mt-6 text-lg font-medium text-pretty text-red-500 sm:text-xl/8">Sorry, we couldn’t find the page you’re looking for.</p>
    <div className="mt-10 flex items-center justify-center gap-x-6">
      <a href="/product" className="rounded-md bg-blue-300 px-5 p-2.5  text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"> back </a>
      
    </div>
  </div>

        </>)
}
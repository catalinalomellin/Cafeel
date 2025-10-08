import Link from 'next/link'

export default function Home() {
  return (
    <main className="w-full max-w-md">
      <div className="bg-white rounded-3xl p-6 main-bg shadow-xl">
        <h1 className="text-4xl font-extrabold text-black logo-title">Se organizado</h1>
        <h2 className="text-2xl font-medium text-orange-300">Empieza hoy</h2>
        <div className="my-6 flex justify-center">
          <img src="/calendar-illustration.png" alt="calendar" className="w-64 h-48 object-contain" />
        </div>
        <div className="flex flex-col gap-3">
          <Link href="/login"><button className="btn-primary w-full py-3 rounded-full font-semibold">Acceder</button></Link>
          <Link href="/register"><button className="w-full py-3 rounded-full font-semibold border border-green-200">Registrarse</button></Link>
        </div>
      </div>
    </main>
  )
}

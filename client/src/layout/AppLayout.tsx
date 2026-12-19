import { Outlet, useLocation} from "react-router-dom"
import Header from "../components/app/Header"
import SideBar from "../components/app/SideBar"
import BottomNav from "../components/app/BottomNav"
import { useViewport } from "../utils/useViewport"
import { MobileHeader } from "../components/app/MobileHeader"

const AppLayout = () => {
  const location = useLocation()
  const width = useViewport()

  const showHeader = location.pathname === "/app/home"

  return (
    <div className="h-dvh flex flex-col text-white overflow-hidden">

      {width < 768 ? <MobileHeader /> : (showHeader && <Header />)}

      <div className="flex flex-1 min-h-0">

        <SideBar />
        <BottomNav />

        <main className="min-w-0 min-h-0 flex-1 overflow-hidden md:px-6 lg:pl-20 xl:pl-30 lg:pr-8 no-scrollbar z-0">
          <Outlet />
        </main>

      </div>

    </div>
  )
}

export default AppLayout
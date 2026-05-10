import Sidebar from '@/components/shared/Sidebar'
import TopBar from '@/components/shared/Topbar';
import { Outlet, createRootRoute } from '@tanstack/react-router'
// import { TanStackRouterDevtools } from '@tanstack/router-devtools'
export const Route = createRootRoute({
  component: () => (
    <div className=' flex h-screen overflow-hidden bg-background'>
      <Sidebar /> 
      <div className='flex flex-1 flex-col overflow-hidden'>
        <TopBar />
        <main className='flex-1 overflow-auto p-6'>
          <Outlet />
        </main>
      </div>
      {/* <TanStackRouterDevtools position='bottom-right'/> */}
    </div>
  ),
});

import Link from "next/link";


const DasbordLayout = ({children}) => {
    return (
        <div>
           <div class="$$drawer lg:$$drawer-open">
  <input id="my-drawer-3" type="checkbox" class="$$drawer-toggle" />
  <div class="$$drawer-content flex flex-col items-center justify-center">
    {/* <!-- Page content here --> */}
    {children}
    <label for="my-drawer-3" class="$$btn $$$$drawer-button lg:hidden">
      Open drawer
    </label>
  </div>
  <div class="$$drawer-side">
    <label for="my-drawer-3" aria-label="close sidebar" class="$$drawer-overlay"></label>
    <ul class="$$menu bg-base-200 min-h-full w-80 p-4">
      {/* <!-- Sidebar content here --> */}
      <li className="text-black"><Link href="/dasbord">Dasbord</Link></li>
      <li className="text-black"><Link href="/dasbord/profile">Profile</Link></li>
      <li className="text-black"><Link href="/dasbord/revenue">Revenue</Link></li>
    </ul>
  </div>
</div>
        </div>
    );
};

export default DasbordLayout;
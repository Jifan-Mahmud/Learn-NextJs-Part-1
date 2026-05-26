import Link from "next/link";
import { Roboto } from 'next/font/google'

export const metadata = {
  title: 'All User',
  description: 'All the user information',
}


 
const roboto = Roboto({
  weight: '400',
  subsets: ['latin'],
})

// const moonDance = MoonDance({
//   weight: '400',
//   subsets: ['latin'],
// })
 
const UserPage = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  const users = await res.json();
  return (
    <div  className={roboto.className}>
      <h2>User are come here</h2>
      <div className="grid grid-cols-3 gap-4 container mx-auto">
      {users.map((user) => (
        <div key={user.id} class="$$card bg-primary text-primary-content w-96 shadow-xl m-4  p-4 rounded-3xl">
          <div class="$$card-body">
            <h2 class="$$card-title">{user.name}</h2>
            <p>
              <span class="$$font-bold">Email:</span> {user.email}
            </p>
            <p>
              <span class="$$font-bold">Phone:</span> {user.phone}
            </p>
            <div class="$$card-actions justify-end">
                <Link href={`/users/${user.id}`}>
              <button class="$$btn">Details</button>
              </Link>
            </div>
          </div>
        </div>
      ))}
      </div>
    </div>
  );
};

export default UserPage;

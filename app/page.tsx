import { auth } from "@/auth";
import connectDb from "@/lib/db";
import User from "@/models/user.model";
import { redirect } from "next/navigation";
import EditRoleMobile from "@/components/EditRoleMobile"; 

async function Home() {
  await connectDb()
  const session = await auth()
  const user = await User.findById(session?.user?.id)
  if (!user) {
    redirect("/login")
  }

  const inCompleteProfile = !user.mobile || !user.role ||( !user.mobile && user.role =="user")
  if (inCompleteProfile) {
    return <EditRoleMobile />  
  }
  return (
    <div>
      <h1>Welcome to Snapcart</h1>
      <p>Your one-stop shop for all your needs!</p>
    </div>
  );
}

export default Home;
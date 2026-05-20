// auth.js
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        const users = [
          { id: 1, name: "Ram", email: "Ram1@yahoo.com", password: "ram@123" },
          { id: 2, name: "John", email: "John2@yahoo.com", password: "John2@123" },
          { id: 3, name: "Smith", email: "Smith3@yahoo.com", password: "Smith3@123" },
          { id: 4, name: "Allen", email: "Allen4@yahoo.com", password: "Allen4@123" },
          { id: 5, name: "Nicoles", email: "Nicoles5@yahoo.com", password: "Nicoles5@123" },
        ];
        const foundUser = users.find(
          (u) => u.email === credentials.email
        );
        if (foundUser && foundUser.password === credentials.password) {
          return { id: foundUser.id, name: foundUser.name, email: foundUser.email };
        }
        return null;
      }
      // async authorize(credentials) {
      // const user=await fetch("http://localhost:3001/user")
      // const userData=user.json()
      // if(credentials.email===userData.email && credentials.password===userData.password){
      //   return { id: userData.id, name: userData.name, email: userData.email };
      // }
      // return null
      // }

    }),
  ],
  session:{
maxAge:60*60,

  }
});




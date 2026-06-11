import NextAuth from "next-auth";
import Google from "next-auth/providers/google";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async signIn({ profile, account }) {
      // aceita pelo domínio hosted (hd) ou pelo email diretamente
      const hd = (profile as any)?.hd ?? "";
      const email = profile?.email ?? "";
      const allowedDomains = ["druidcreative.gg", "druidcreative.com.br"];
      return allowedDomains.includes(hd) || allowedDomains.some(d => email.endsWith(`@${d}`));
    },
    async session({ session }) {
      return session;
    },
  },
  pages: {
    signIn: "/login",
    error: "/login",
  },
});

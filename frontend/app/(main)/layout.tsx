import Footer from "@/app/_components/Footer";
import Header from "@/app/_components/Header";
import { ReduxProvider } from "@/app/_store/provider";

interface Props {
  children: React.ReactNode;
}
async function MainLayout({ children }: Props) {
  return (
    <ReduxProvider>
      <Header />
      <div className="flex-1 px-8 py-12">
        <main className="max-w-7xl mx-auto w-full ">{children}</main>
      </div>
      <Footer />
    </ReduxProvider>
  );
}

export default MainLayout;

import SubPageNavbar from '@/components/SubPageNavbar';

export default function DiningLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <SubPageNavbar activeLink="Dining" />
            <main className="flex-grow">{children}</main>
        </>
    );
}

import SubPageNavbar from '@/components/SubPageNavbar';

export default function ReservationLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <SubPageNavbar activeLink="Suites" />
            <main className="flex-grow">{children}</main>
        </>
    );
}

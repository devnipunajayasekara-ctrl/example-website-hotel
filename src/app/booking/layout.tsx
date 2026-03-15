import SubPageNavbar from '@/components/SubPageNavbar';

export default function BookingLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <SubPageNavbar />
            <main className="flex-grow">{children}</main>
        </>
    );
}

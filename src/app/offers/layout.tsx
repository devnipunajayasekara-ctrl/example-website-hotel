import SubPageNavbar from '@/components/SubPageNavbar';

export default function OffersLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <SubPageNavbar activeLink="Offers" />
            <main className="flex-grow">{children}</main>
        </>
    );
}

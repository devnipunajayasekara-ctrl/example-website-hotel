import SubPageNavbar from '@/components/SubPageNavbar';

export default function ContactLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <SubPageNavbar activeLink="Contact" />
            <main className="flex-grow">{children}</main>
        </>
    );
}

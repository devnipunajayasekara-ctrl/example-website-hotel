import SubPageNavbar from '@/components/SubPageNavbar';

export default function WellnessLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <SubPageNavbar activeLink="Wellness" />
            <main className="flex-grow">{children}</main>
        </>
    );
}

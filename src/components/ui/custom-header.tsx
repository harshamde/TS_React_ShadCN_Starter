import type React from 'react';

function HeaderComponent(props: { title: string; actions: React.ReactNode[] }) {
    const { title, actions } = props;

    return (
        <header className="flex shrink-0  h-16 bg-card sticky top-0 z-20 border-b">
            <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
                <h1 className="text-base font-medium">{title}</h1>
                <div className="ml-auto flex items-center gap-2">{actions}</div>
            </div>
        </header>
    );
}

export default HeaderComponent;

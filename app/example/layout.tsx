export default function EampleLayout(
    {children}: {children: React.ReactNode}) {
    return (
        <section>
            <div>Example Header</div>
            {children}
            <div>Example Footer</div>
        </section>
    );
}


//practice
//make new url
// pratice/user
// display "user page"

// pratice/user/profile
//display "user profile page"

// practice/user/setting
//display "user setting page"

// add layout to pratice/user
// on top of the page, display "user layout header"
// on bottom of the page, display "user layput footer"
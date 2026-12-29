import { UI } from "../../UI/UI.js";



export const HOME_LAYOUT = {
    screen: 'home',

    nodes:({ appState, weeklyLeaderboard, metrics }) => [
UI.card({
            id: "welcome",
            owner: "home",
            layout: "content",

            children: [
            UI.column({
            gap: 0,
            children: [
                UI.text({
                    id: "title",
                    typography: "title",
                    color: "heading",
                    value: "Welcome to the Educational Lessons App"
                }),
               UI.divider({
    color: "#ff0000",
    thickness: 2,
    margin: 12
}),
                UI.text({
                    id: "prompt",
                    typography: "body",
                    color: "text",
                    value: appState.user
                        ? `Welcome back, ${appState.user.displayName || appState.user.email || ""}!`
                        : "Create an account or log in to continue."
                }),
             

            ]


        }),
        
             UI.row({
            gap: 6,
            wrap: true,
            children: appState.user
                ? [
                    UI.button({
                        id: "profile-button",
                        action: "openPlayerProfile",
                        text: "My Profile"
                    }),
                   UI.divider({
    color: "#ff0000",
    thickness: 2,
    height: 20,
    margin: 12
}),
                    UI.button({
                        id: "continue-button",
                        action: "browseLessons",
                        text: "Continue Learning"
                    }),
                    UI.button({
                        id: "logout-button",
                        action: "logout",
                        text: "Log Out"
                    }),
                   
                ]
                : [
                    UI.button({
                        id: "register-button",
                        action: "showRegister",
                        text: "Create Account",
                        width: 200
                    }),
                    UI.button({
                        id: "login-button",
                        action: "showLogin",
                        text: "Log In",
                        width: 200
                    })
                ]
        })
    ]
    })
,
UI.card({
    id: "nested-overflow-test",
    x: 40,
    width: 280,
    height: 180,
    padding: 10,
    color: "#eeeeee",
    children: [
        UI.card({
            id: "nested-overflow-child",
            x: 0,
            width: 500,
            height: 140,
            padding: 0,
            color: "#ffaaaa",
            children: [
                UI.button({
                    id: "nested-overflow-button",
                    text: "Nested overflow",
                    width: 460,
                    height: 200
                })
            ]
        })
    ]
}),
        {
            id: 'weekly-leaderboard',
                type: 'card',
                owner: 'home',
                layout: 'content',
                children: [
                     {
                        id: 'weekly-title',
                        type: 'text',
                        typography: 'title',
                        color: 'heading',
                        value: '🏆 Weekly Leaderboard'
                    },
                    {
            id: 'weekly-week',
            type: 'text',
            typography: 'body',
            color: 'text',
            value: `Week ${weeklyLeaderboard?.weekKey || ''}`
        },
             ...(weeklyLeaderboard?.players?.length
            ? weeklyLeaderboard.players.slice(0, 5).map((player, index) => ({
                id: `weekly-player-${player.userId}`,
                type: 'text',
                typography: 'body',
                color: 'text',
                value: `${player.rank || index + 1}. ${player.displayName || 'Learner'} — ${player.weeklyScore} points`
            }))
             : [{
                        id: 'weekly-empty',
                        type: 'text',
                        typography: 'body',
                        color: 'text',
                        value: 'No weekly rankings yet. Complete a lesson to appear here!'
                    }]
                )
            ]
        },
     
   
    ]
};
    


import { UI } from "../../UI/UI.js";



export const HOME_LAYOUT = {
    screen: 'home',

    nodes:({ appState, weeklyLeaderboard }) => [
UI.card({
            id: "welcome",
            owner: "home",
            layout: "content",

            children: [
                UI.text({
            id: "title",
            typography: "title",
            color: "heading",
            value: "Welcome to the Educational Lessons App"
        }),
                {
                    id: "prompt",
                    type: "text",
                    typography: "body",
                    color: "text",
                    value: appState.user
                        ? `Welcome back, ${appState.user.displayName || appState.user.email || ""}!`
                        : "Create an account or log in to continue."
                },

                {
                    id: "home-navigation",
                    type: "card",
                    owner: "home",
                    layout: {
                        type: "horizontal",
                        wrap: true,
                        gap: 12,
                        rowGap: 12
                    },
                    children: appState.user
                        ? [
                           UI.button({
                                id: "profile-button",
                                action: "openPlayerProfile",
                                text: "My Profile"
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
                            })
                        ]
                        : [
                            {
                                id: "register-button",
                                type: "button",
                                action: "showRegister",
                                text: "Create Account",
                                width: 200
                            },
                            {
                                id: "login-button",
                                type: "button",
                                action: "showLogin",
                                text: "Log In",
                                width: 200
                            }
                        ]
                }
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
            }])   ]   


        }
    ]
}

//         {
//             id: 'welcome',
//             type: 'card',
//             owner: 'home',
//             layout: 'content',

//             children: [
//                 {
//                     id: 'title',
//                     type: 'text',       
//                     typography: 'title',
//                     color: 'heading',
//                     value: 'Welcome to the Educational Lessons App'
//                 },
//                 {
//                     id: 'prompt',
//                     type: 'text',
//                     typography: 'body',
//                     color: 'text',
//                     value: appState.user
//                         ? `Welcome back, ${appState.user.displayName || appState.user.email || ''}!`
//                         : 'Create an account or log in to continue.'
//                 },
//                 // HORIZONTAL BUTTON CARD
//         {
//             id: 'home-navigation',
//             type: 'card',
//             owner: 'home',
//             layout: {
//                 type: 'horizontal',
//                 wrap: true,
//                 gap: 12,
//                 rowGap: 12
//             },
//             children: [
// ...(appState.user
//                     ? [
//                         {
//     id: 'profile-button',
//     type: 'button',
//     action: 'openPlayerProfile',
//     text: 'My Profile'
  
// },
// {
//     id: 'continue-button',
//     type: 'button',
//     action: 'browseLessons',
//     text: 'Continue Learning'
 
// },
//                         {
//                             id: 'logout-button',
//                             type: 'button',
//                             action: 'logout',
//                             text: 'Log Out'
//                         }
//                     ]
//                     : [
//                         {
//                             id: 'register-button',
//                             type: 'button',
//                             action: 'showRegister',
//                             text: 'Create Account',
//                             width: 200
//                         },
//                         {
//                             id: 'login-button',
//                             type: 'button',
//                             action: 'showLogin',
//                             text: 'Log In',
//                             width: 200
//                         }
//                     ])
//             ]
//         }
//          ]
// },
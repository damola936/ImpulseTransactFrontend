import {driver} from "driver.js";
import "driver.js/dist/driver.css";

const driverObj = driver({
    showProgress : true,
    showButtons : ["next", "previous", "close"],
    onInteraction : (element, step, {region, driver}) => {
        if(region !== "outside"){
            return;
        }

        driver.nudge({description: step.data.hint});
        return false;
    },
    
    steps : [
        {
            element: ".account-card",
            popover: {
                title: "Account Overview",
                description: "This section provides a comprehensive overview of your account, including your account name, number, and current status. You can quickly access essential information about your account here.",
                position: "bottom"
            },
            data: {
                hint: "This is your account overview section. Here you can see your account name, number, and status."
            }
        },
        {
            element: ".transactions-card",
            popover: {
                title: "Recent Transactions",
                description: "This section displays your most recent transactions, allowing you to quickly review your account activity. You can see the date, amount, and status of each transaction.",
                position: "bottom"
            },
            data: {
                hint: "This is your recent transactions section. Here you can see your latest account activity."
            }
        },
        {
            element : ".app-sidebar",
            popover : {
                title : "Navigation",
                description : "Navigate between pages of your choice",
                position : "bottom"
            },
            data : {
                hint: "This is the navigation bar. Here you can navigate between pages"
            }
        },
        {
            element : ".transactions",
            popover : {
                title : "Transactions",
                description : "Click here to view your transactions",
                position : "bottom"
            },
            data : {
                hint : "Click here to view all your transactions"
            }
        },
        {
            element: ".settings",
            popover : {
                title : "Settings",
                description : "Click here to change app settings",
                position : "bottom"
            },
            data : {
                hint : "Click here to change settings"
            }
        },
        {
            element : ".transaction-button",
            popover : {
                title : "Make Transactions",
                description : "You can transfer between accounts within a few clicks",
                position : "bottom"
            },
            data : {
                hint : "Make transactions here"
            }
        }
    ]
});

export function initiateTour(){
    driverObj.drive()
    localStorage.setItem("hasDoneTour", true)
}
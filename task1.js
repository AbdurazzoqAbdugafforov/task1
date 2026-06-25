let sum = (arg) => {
    if (typeof arg === "number") {
        return Math.sqrt(arg);

    } else if (typeof arg === "string") {
        return Math.sqrt(+arg);

    } else if (typeof arg === "boolean") {
        return "Error: boolean value is not allowed";

    } else if (Array.isArray(arg)) {
        return arg.map(item => Math.sqrt(item));

    } else if (typeof arg === "object" && arg !== null) {
        let summa = 0;

        for (let prop in arg) {
            if (typeof arg[prop] === "number") {
                summa += arg[prop];
            }
        }

        return summa;
    }
};

alert(sum(null));
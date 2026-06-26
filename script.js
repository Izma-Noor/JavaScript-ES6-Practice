const showMessage = () =>
{
    // let & const
    const country = "Pakistan";

    // Object + Destructuring
    let student =
    {
        name: "Izma",
        semester: 4,
        university: "UAF Burewala"
    };

    let { name, semester, university } = student;

    alert(`Student: ${name}`);
    alert(`Semester: ${semester}`);
    alert(`University: ${university}`);

    alert(`Country: ${country}`);

    // map()
    let numbers =
    [
        10,
        20,
        30
    ];

    let mapResult =
    numbers.map((number) =>
    {
        return number * 2;
    });

    alert(`Map Result: ${mapResult}`);

    // Spread Operator
    let fruits =
    [
        "Apple",
        "Mango",
        "Orange"
    ];

    let newFruits =
    [
        ...fruits,
        "Banana"
    ];

    alert(`Spread Result: ${newFruits}`);

    // find()
    let students =
    [
        {
            id: 1,
            name: "Ali"
        },

        {
            id: 2,
            name: "Sara"
        },

        {
            id: 3,
            name: "Izma"
        }
    ];

    let foundStudent =
    students.find((item) =>
    {
        return item.id == 3;
    });

    alert(`Find Result: ${foundStudent.name}`);

    // filter()
    let filterNumbers =
    [
        10,
        20,
        30,
        40,
        50
    ];

    let filterResult =
    filterNumbers.filter((number) =>
    {
        return number > 25;
    });

    alert(`Filter Result: ${filterResult}`);
}
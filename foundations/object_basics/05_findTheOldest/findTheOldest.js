const findTheOldest = function(people) {
    return people.reduce((oldest, person) => {
        function getAge(someone) {
            const birth = someone.yearOfBirth, death = someone.yearOfDeath;
            return death ? death - birth : (new Date()).getFullYear() - birth;
        }
        return getAge(oldest) > getAge(person) ? oldest : person;
    });
};

// Do not edit below this line
module.exports = findTheOldest;

import random


def generate_name():
    names = [
        "Ариэль",
        "Торин",
        "Элвин",
        "Лиара",
        "Каэл",
        "Мира",
        "Дарион",
        "Элора"
    ]

    return random.choice(names)


def roll_dice(sides):
    return random.randint(1, sides)

def assign_stats():
    stats = {
        "Сила": roll_dice(6) + roll_dice(6) + roll_dice(6),
        "Ловкость": roll_dice(6) + roll_dice(6) + roll_dice(6),
        "Телосложение": roll_dice(6) + roll_dice(6) + roll_dice(6),
        "Интеллект": roll_dice(6) + roll_dice(6) + roll_dice(6),
        "Мудрость": roll_dice(6) + roll_dice(6) + roll_dice(6),
        "Харизма": roll_dice(6) + roll_dice(6) + roll_dice(6)
    }

    return stats


def generate_race():
    races = [
        "Человек",
        "Эльф",
        "Дварф",
        "Полурослик",
        "Орк",
        "Гном"
    ]

    return random.choice(races)


def generate_class():
    classes = [
        "Воин",
        "Маг",
        "Плут",
        "Жрец",
        "Паладин",
        "Бард",
        "Варвар"
    ]

    return random.choice(classes) 


def calculate_modifier(stat_value):
    return (stat_value - 10) // 2


def generate_backstory():
    beginnings = [
        "Родился в маленькой деревне",
        "Вырос среди кочевников",
        "Был учеником известного мага",
        "Потерял свою семью в детстве",
        "Когда-то служил королевской армии",
        "С детства мечтал о приключениях"
    ]

    endings = [
        "и теперь ищет древние сокровища.",
        "и отправился исследовать мир.",
        "но однажды решил изменить свою судьбу.",
        "и надеется раскрыть старую тайну.",
        "и мечтает стать настоящей легендой.",
        "и теперь путешествует в поисках ответов."
    ]

    return f"{random.choice(beginnings)} {random.choice(endings)}"

def format_character_card(name, race, char_class, stats, backstory):
    card = f"""
       СЛУЧАЙНЫЙ ПЕРСОНАЖ

Имя: {name}
Раса: {race}
Класс: {char_class}

ХАРАКТЕРИСТИКИ:
"""

    for stat, value in stats.items():
        modifier = calculate_modifier(value)

        card += f"{stat}: {value} ({modifier:+d})\n"

    card += f"""
ПРЕДЫСТОРИЯ:
{backstory}

"""

    return card


def main():
    name = generate_name()
    race = generate_race()
    char_class = generate_class()
    stats = assign_stats()
    backstory = generate_backstory()

    character = format_character_card(
        name,
        race,
        char_class,
        stats,
        backstory
    )

    print(character)


if __name__ == "__main__":
    main()
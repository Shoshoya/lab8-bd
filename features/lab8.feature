Feature: Тестування сайту AutomationExercise з використанням BDD

  Scenario: Реєстрація користувача
    Given користувач відкриває головну сторінку
    When користувач переходить на сторінку Signup/Login
    And вводить ім'я "TestUser" та email "testuser@example.com"
    And натискає кнопку Signup
    Then з'являється форма Enter Account Information

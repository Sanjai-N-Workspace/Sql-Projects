import mysql.connector
from mysql.connector import Error

try:
  connection = mysql.connector.connect(
    host='localhost',
    database='uber',
    user='root',
    password='mysql'
  )

  if connection.is_connected():
    print("Database connected using python")

    cursor = connection.cursor()

    # query = "SELECT * FROM rides"
    query = input("Enter your Query:")

    cursor.execute(query)

    rows = cursor.fetchall()

    for row in rows:
      print(row)

except Error as e:
  print("Error in the mysql Connection", e)

finally:
  if connection.is_connected():
    cursor.close()
    connection.close()
    print("MySQL connection is closed")
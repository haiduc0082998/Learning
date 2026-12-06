import os
ROOT=os.environ.get('LEARNING_ROOT',os.path.abspath(os.path.join(os.path.dirname(__file__),'..','..')))
OUT=os.path.join(os.path.dirname(__file__),'out');os.makedirs(OUT,exist_ok=True)

import ctypes as c, ctypes.util
from pathlib import Path
r=c.CDLL(ctypes.util.find_library('rsvg-2'))
k=c.CDLL(ctypes.util.find_library('cairo'))
g=c.CDLL(ctypes.util.find_library('gobject-2.0'))
r.rsvg_handle_new_from_file.argtypes=[c.c_char_p,c.c_void_p];r.rsvg_handle_new_from_file.restype=c.c_void_p
r.rsvg_handle_render_cairo.argtypes=[c.c_void_p,c.c_void_p];r.rsvg_handle_render_cairo.restype=c.c_bool
k.cairo_image_surface_create.argtypes=[c.c_int,c.c_int,c.c_int];k.cairo_image_surface_create.restype=c.c_void_p
k.cairo_create.argtypes=[c.c_void_p];k.cairo_create.restype=c.c_void_p
k.cairo_surface_write_to_png.argtypes=[c.c_void_p,c.c_char_p];k.cairo_surface_write_to_png.restype=c.c_int
k.cairo_destroy.argtypes=[c.c_void_p];k.cairo_surface_destroy.argtypes=[c.c_void_p];g.g_object_unref.argtypes=[c.c_void_p]
OUT=Path('/workspace/work/illustrations-completion-20261206/high')
for f in Path('/workspace/sites/geoeasy/public/assets/geoeasy/lessons/completion').glob('high-*.svg'):
 h=r.rsvg_handle_new_from_file(str(f).encode(),None)
 assert h, f
 import xml.etree.ElementTree as ET
 a=ET.parse(f).getroot().attrib
 s=k.cairo_image_surface_create(0,int(a['width']),int(a['height']));ctx=k.cairo_create(s)
 assert r.rsvg_handle_render_cairo(h,ctx),f
 assert k.cairo_surface_write_to_png(s,str(OUT/(f.stem+'.png')).encode())==0,f
 k.cairo_destroy(ctx);k.cairo_surface_destroy(s);g.g_object_unref(h)
 print(f.name,'rendered')
